/**
 * All localStorage access for the application lives in this file.
 * Components never touch localStorage directly; they call these functions.
 */

const LANDS_STORAGE_KEY = 'agricultural_lands'

/** Reads the raw array of lands. Never throws: returns [] on any problem. */
function readStoredLands() {
  try {
    const storedValue = window.localStorage.getItem(LANDS_STORAGE_KEY)
    if (storedValue === null) {
      return []
    }
    const parsedValue = JSON.parse(storedValue)
    if (!Array.isArray(parsedValue)) {
      return []
    }
    return parsedValue
  } catch (readError) {
    console.error('تعذّرت قراءة بيانات الأراضي من المتصفح', readError)
    return []
  }
}

/** Writes the full array of lands back to localStorage. Returns true on success. */
function writeStoredLands(lands) {
  try {
    window.localStorage.setItem(LANDS_STORAGE_KEY, JSON.stringify(lands))
    return true
  } catch (writeError) {
    console.error('تعذّرت حفظ بيانات الأراضي في المتصفح', writeError)
    return false
  }
}

function generateUniqueId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `generated-id-${Date.now()}-${Math.random().toString(16).slice(2)}`
}

/** Returns every registered land, oldest first. Include archived by default. */
export function loadAllLands({ includeArchived = false } = {}) {
  const storedLands = readStoredLands()
  if (includeArchived) {
    return storedLands
  }
  return storedLands.filter((land) => !land.isArchived)
}

/** Returns every archived land. */
export function loadArchivedLands() {
  const storedLands = readStoredLands()
  return storedLands.filter((land) => land.isArchived)
}

/** Returns a single land by id, or null when it does not exist. */
export function findLandById(landId) {
  try {
    const storedLands = readStoredLands()
    const foundLand = storedLands.find((land) => land.id === landId)
    return foundLand ?? null
  } catch (findError) {
    console.error('تعذّر البحث عن الأرض', findError)
    return null
  }
}

/**
 * Persists a new land and returns it, or null if the write failed.
 * landData: { name, area, soilType, latitude, longitude, iconId }
 */
export function addLand(landData) {
  try {
    const createdLand = {
      id: generateUniqueId(),
      name: String(landData.name).trim(),
      area: landData.area,
      soilType: landData.soilType,
      latitude: landData.latitude,
      longitude: landData.longitude,
      cropRecords: [],
      isArchived: false,
      iconId: landData.iconId ?? 'default',
    }
    const storedLands = readStoredLands()
    const updatedLands = [...storedLands, createdLand]
    const didSave = writeStoredLands(updatedLands)
    return didSave ? createdLand : null
  } catch (addError) {
    console.error('تعذّر إضافة الأرض', addError)
    return null
  }
}

/** Merges updatedFields into an existing land. Returns the updated land, or null. */
export function updateLand(landId, updatedFields) {
  try {
    const storedLands = readStoredLands()
    let updatedLand = null
    const updatedLands = storedLands.map((land) => {
      if (land.id !== landId) {
        return land
      }
      updatedLand = { ...land, ...updatedFields }
      return updatedLand
    })
    if (updatedLand === null) {
      return null
    }
    const didSave = writeStoredLands(updatedLands)
    return didSave ? updatedLand : null
  } catch (updateError) {
    console.error('تعذّر تحديث الأرض', updateError)
    return null
  }
}

/** Removes a land. Returns true when it was removed and saved. */
export function deleteLand(landId) {
  try {
    const storedLands = readStoredLands()
    const remainingLands = storedLands.filter((land) => land.id !== landId)
    if (remainingLands.length === storedLands.length) {
      return false
    }
    return writeStoredLands(remainingLands)
  } catch (deleteError) {
    console.error('تعذّر حذف الأرض', deleteError)
    return false
  }
}

/**
 * Appends a crop record to a land. Returns the created record, or null.
 * cropRecordData: { cropName, plantingDate, harvestDate }
 */
export function addCropRecord(landId, cropRecordData) {
  try {
    const createdCropRecord = {
      id: generateUniqueId(),
      cropName: String(cropRecordData.cropName).trim(),
      plantingDate: cropRecordData.plantingDate,
      harvestDate: cropRecordData.harvestDate ?? '',
    }
    const storedLands = readStoredLands()
    let hasLand = false
    const updatedLands = storedLands.map((land) => {
      if (land.id !== landId) {
        return land
      }
      hasLand = true
      return { ...land, cropRecords: [...(land.cropRecords ?? []), createdCropRecord] }
    })
    if (!hasLand) {
      return null
    }
    const didSave = writeStoredLands(updatedLands)
    return didSave ? createdCropRecord : null
  } catch (addError) {
    console.error('تعذّر إضافة سجل الزراعة', addError)
    return null
  }
}

/** Updates one crop record of a land. Returns the updated record, or null. */
export function updateCropRecord(landId, cropRecordId, updatedFields) {
  try {
    const storedLands = readStoredLands()
    let updatedCropRecord = null
    const updatedLands = storedLands.map((land) => {
      if (land.id !== landId) {
        return land
      }
      const cropRecords = land.cropRecords ?? []
      const nextCropRecords = cropRecords.map((cropRecord) => {
        if (cropRecord.id !== cropRecordId) {
          return cropRecord
        }
        updatedCropRecord = { ...cropRecord, ...updatedFields }
        return updatedCropRecord
      })
      return { ...land, cropRecords: nextCropRecords }
    })
    if (updatedCropRecord === null) {
      return null
    }
    const didSave = writeStoredLands(updatedLands)
    return didSave ? updatedCropRecord : null
  } catch (updateError) {
    console.error('تعذّر تحديث سجل الزراعة', updateError)
    return null
  }
}

/** Removes a crop record from a land. Returns true on success. */
export function deleteCropRecord(landId, cropRecordId) {
  try {
    const storedLands = readStoredLands()
    let hasRemoved = false
    const updatedLands = storedLands.map((land) => {
      if (land.id !== landId) {
        return land
      }
      const cropRecords = land.cropRecords ?? []
      const remainingCropRecords = cropRecords.filter(
        (cropRecord) => cropRecord.id !== cropRecordId,
      )
      if (remainingCropRecords.length !== cropRecords.length) {
        hasRemoved = true
      }
      return { ...land, cropRecords: remainingCropRecords }
    })
    if (!hasRemoved) {
      return false
    }
    return writeStoredLands(updatedLands)
  } catch (deleteError) {
    console.error('تعذّر حذف سجل الزراعة', deleteError)
    return false
  }
}

/** Archives a land (soft delete). Returns the updated land, or null. */
export function archiveLand(landId) {
  try {
    const storedLands = readStoredLands()
    let updatedLand = null
    const updatedLands = storedLands.map((land) => {
      if (land.id !== landId) {
        return land
      }
      updatedLand = { ...land, isArchived: true }
      return updatedLand
    })
    if (updatedLand === null) {
      return null
    }
    const didSave = writeStoredLands(updatedLands)
    return didSave ? updatedLand : null
  } catch (archiveError) {
    console.error('تعذّر أرشفة الأرض', archiveError)
    return null
  }
}

/** Unarchives a land. Returns the updated land, or null. */
export function unarchiveLand(landId) {
  try {
    const storedLands = readStoredLands()
    let updatedLand = null
    const updatedLands = storedLands.map((land) => {
      if (land.id !== landId) {
        return land
      }
      updatedLand = { ...land, isArchived: false }
      return updatedLand
    })
    if (updatedLand === null) {
      return null
    }
    const didSave = writeStoredLands(updatedLands)
    return didSave ? updatedLand : null
  } catch (unarchiveError) {
    console.error('تعذّر إلغاء أرشفة الأرض', unarchiveError)
    return null
  }
}

/** Updates the icon of a land. Returns the updated land, or null. */
export function updateLandIcon(landId, iconId) {
  try {
    const storedLands = readStoredLands()
    let updatedLand = null
    const updatedLands = storedLands.map((land) => {
      if (land.id !== landId) {
        return land
      }
      updatedLand = { ...land, iconId }
      return updatedLand
    })
    if (updatedLand === null) {
      return null
    }
    const didSave = writeStoredLands(updatedLands)
    return didSave ? updatedLand : null
  } catch (iconError) {
    console.error('تعذّر تحديث أيقونة الأرض', iconError)
    return null
  }
}
