import { getCrashlytics, recordError } from 'firebase/crashlytics'
import { app } from './firebase.js'

export function reportError(error) {
  if (app) recordError(getCrashlytics(app), error)
}
