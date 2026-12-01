import { PlayerCampaignList } from '@/components/player-campaigns/player-campaign-list'
import { getSessionOrDev } from '@/lib/auth0'
import { redirect } from 'next/navigation'

export default async function PlayerCampaignsPage({ searchParams }: Readonly<{ searchParams: Promise<{ view?: string }> }>) {
  const session = await getSessionOrDev()
  if (!session?.user?.sub) redirect('/auth/login?returnTo=/campaigns/player')
  const inactive = (await searchParams).view === 'inactive'
  return <PlayerCampaignList actorId={session.user.sub} inactive={inactive} />
}
