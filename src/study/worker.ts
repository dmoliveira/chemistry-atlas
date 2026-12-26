// Both offline status cards use one reply channel per operation. Older workers
// can lack a new message type until all open tabs have moved to this edition.
export function askWorker<T>(worker: ServiceWorker, message: object, timeoutMs: number): Promise<T> {
  return new Promise((resolve, reject) => {
    const { port1, port2 } = new MessageChannel()
    const timeout = window.setTimeout(() => {
      port1.close()
      reject(Error('No offline response'))
    }, timeoutMs)
    port1.onmessage = ({ data }) => {
      clearTimeout(timeout)
      port1.close()
      if (!data || data.error) reject(Error('Offline storage unavailable'))
      else resolve(data)
    }
    worker.postMessage(message, [port2])
  })
}
