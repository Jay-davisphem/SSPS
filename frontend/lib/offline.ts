import { create } from "zustand"

interface OfflineState {
  isOnline: boolean
  setOnlineStatus: (status: boolean) => void
}

export const useOffline = create<OfflineState>((set) => ({
  isOnline: typeof navigator !== "undefined" ? navigator.onLine : true,
  setOnlineStatus: (status: boolean) => set({ isOnline: status }),
}))

// Hook to initialize online/offline listeners
export const useOnlineStatus = () => {
  const { setOnlineStatus } = useOffline()

  if (typeof window !== "undefined") {
    window.addEventListener("online", () => setOnlineStatus(true))
    window.addEventListener("offline", () => setOnlineStatus(false))
  }
}

export class OfflineDB {
  private dbName = "StudentPaymentDB"
  private version = 1
  private db: IDBDatabase | null = null

  async init() {
    return new Promise<void>((resolve, reject) => {
      const request = indexedDB.open(this.dbName, this.version)

      request.onerror = () => reject(request.error)
      request.onsuccess = () => {
        this.db = request.result
        resolve()
      }

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result

        // Create stores for offline data
        if (!db.objectStoreNames.contains("transactions")) {
          const transactionStore = db.createObjectStore("transactions", { keyPath: "id" })
          transactionStore.createIndex("timestamp", "timestamp")
          transactionStore.createIndex("status", "status")
        }

        if (!db.objectStoreNames.contains("students")) {
          const studentStore = db.createObjectStore("students", { keyPath: "id" })
          studentStore.createIndex("cardId", "cardId")
        }

        if (!db.objectStoreNames.contains("syncQueue")) {
          db.createObjectStore("syncQueue", { keyPath: "id", autoIncrement: true })
        }
      }
    })
  }

  async addTransaction(transaction: any) {
    if (!this.db) await this.init()

    const tx = this.db!.transaction(["transactions"], "readwrite")
    const store = tx.objectStore("transactions")
    await store.add({ ...transaction, synced: false })
  }

  async getTransactions() {
    if (!this.db) await this.init()

    const tx = this.db!.transaction(["transactions"], "readonly")
    const store = tx.objectStore("transactions")
    return new Promise<any[]>((resolve) => {
      const request = store.getAll()
      request.onsuccess = () => resolve(request.result)
    })
  }

  async addToSyncQueue(action: string, data: any) {
    if (!this.db) await this.init()

    const tx = this.db!.transaction(["syncQueue"], "readwrite")
    const store = tx.objectStore("syncQueue")
    await store.add({
      action,
      data,
      timestamp: Date.now(),
      retries: 0,
    })
  }

  async getSyncQueue() {
    if (!this.db) await this.init()

    const tx = this.db!.transaction(["syncQueue"], "readonly")
    const store = tx.objectStore("syncQueue")
    return new Promise<any[]>((resolve) => {
      const request = store.getAll()
      request.onsuccess = () => resolve(request.result)
    })
  }

  async clearSyncQueue() {
    if (!this.db) await this.init()

    const tx = this.db!.transaction(["syncQueue"], "readwrite")
    const store = tx.objectStore("syncQueue")
    await store.clear()
  }
}

export class SyncManager {
  private db = new OfflineDB()
  private isOnline = navigator.onLine

  constructor() {
    this.init()
  }

  private async init() {
    await this.db.init()

    // Listen for online events to trigger sync
    window.addEventListener("online", () => {
      this.isOnline = true
      this.syncData()
    })

    window.addEventListener("offline", () => {
      this.isOnline = false
    })
  }

  async processTransaction(transaction: any) {
    if (this.isOnline) {
      try {
        // Try to process online first
        const response = await fetch("/api/transactions", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(transaction),
        })

        if (response.ok) {
          return await response.json()
        } else {
          throw new Error("Network error")
        }
      } catch (error) {
        // If online processing fails, queue for later
        await this.db.addToSyncQueue("transaction", transaction)
        await this.db.addTransaction(transaction)
        throw error
      }
    } else {
      // Store offline and queue for sync
      await this.db.addToSyncQueue("transaction", transaction)
      await this.db.addTransaction(transaction)
      return { success: true, offline: true }
    }
  }

  async syncData() {
    if (!this.isOnline) return

    const syncQueue = await this.db.getSyncQueue()

    for (const item of syncQueue) {
      try {
        if (item.action === "transaction") {
          await fetch("/api/transactions", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(item.data),
          })
        }
        // Add other sync actions as needed
      } catch (error) {
        console.error("[v0] Sync failed for item:", item, error)
        // Could implement retry logic here
      }
    }

    // Clear sync queue after successful sync
    await this.db.clearSyncQueue()
  }
}

export const offlineDB = new OfflineDB()
export const syncManager = new SyncManager()

export const useOfflineStatus = () => {
  const { isOnline } = useOffline()

  return {
    isOnline,
    processTransaction: syncManager.processTransaction.bind(syncManager),
    syncData: syncManager.syncData.bind(syncManager),
  }
}
