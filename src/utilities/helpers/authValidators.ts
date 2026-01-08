import type { FeatureDto } from './../models/feature.models'
const isFeatureAuthorized = (featureList: FeatureDto[], featureKey: string): boolean => {
  return featureList.map((i) => i.featureKey).includes(featureKey)
}

export const authValidators = {
  isFeatureAuthorized,
}
