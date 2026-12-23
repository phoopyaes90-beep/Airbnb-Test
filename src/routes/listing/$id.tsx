import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/listing/$id')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/ListingDetail/$id"!</div>
}
