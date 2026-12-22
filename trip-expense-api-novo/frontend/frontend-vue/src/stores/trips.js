import { ref } from 'vue'

export const trips = ref([])
export const tripsLoaded = ref(false)

export function resetTrips() {
  trips.value = []
  tripsLoaded.value = false
}