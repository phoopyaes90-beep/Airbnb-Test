import { createFileRoute } from '@tanstack/react-router'
import ListingDetail from '../../features/ListingDetail'

export const Route = createFileRoute('/listing/$id')({
  component:ListingDetail ,
})


