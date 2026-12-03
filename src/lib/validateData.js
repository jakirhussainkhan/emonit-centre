import { siteData } from '../data/siteData.js'
import { navigationData } from '../data/navigationData.js'
import { servicesData } from '../data/servicesData.js'
import { teamData } from '../data/teamData.js'
import { statsData } from '../data/statsData.js'
import { clientsData } from '../data/clientsData.js'

function assertItem(collectionName, item) {
  if (item === null || typeof item !== 'object') {
    throw new Error(`${collectionName} contains an item that is not an object.`)
  }

  if (!item.id) {
    throw new Error(`${collectionName} contains an item without an id.`)
  }

  if (!item.status) {
    throw new Error(`${collectionName} item "${item.id}" is missing status.`)
  }
}

function assertCollection(collectionName, items, expectedLength) {
  if (!Array.isArray(items)) {
    throw new Error(`${collectionName} must be an array.`)
  }

  if (expectedLength !== undefined && items.length !== expectedLength) {
    throw new Error(
      `${collectionName} must contain exactly ${expectedLength} items; found ${items.length}.`,
    )
  }

  const ids = new Set()

  for (const item of items) {
    assertItem(collectionName, item)

    if (ids.has(item.id)) {
      throw new Error(`${collectionName} contains duplicate id "${item.id}".`)
    }

    ids.add(item.id)
  }
}

export function assertDataIntegrity() {
  assertItem('siteData', siteData)
  assertCollection('navigationData', navigationData)
  assertCollection('servicesData', servicesData, 4)
  assertCollection('teamData', teamData, 15)
  assertCollection('statsData', statsData, 3)
  assertCollection('clientsData', clientsData, 6)

  const leaders = teamData.filter((member) => member.isLeader)

  if (leaders.length !== 1) {
    throw new Error(`teamData must contain exactly one leader; found ${leaders.length}.`)
  }
}
