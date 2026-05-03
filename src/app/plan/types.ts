export interface IPlan {
  id: string
  name: string
  commitmentFee: number
  serviceFeePerTrx: number
  maxBranches: number
  dailyTrxLimit: number
  multiBranch: boolean
  createdAt: string | Date
  updatedAt: string | Date
}
