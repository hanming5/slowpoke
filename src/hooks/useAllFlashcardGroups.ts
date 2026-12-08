import { allFlashcardGroups } from 'content-collections'
import { useQuery } from 'convex/react'
import { useMemo } from 'react'
import {
	mapConvexFlashcardGroupSummary,
	mapStaticFlashcardGroupSummary,
} from '@/lib/content/mappers'
import type { FlashcardGroupSummary } from '@/types/content'
import { api } from '../../convex/_generated/api'

const staticGroups = allFlashcardGroups.map(mapStaticFlashcardGroupSummary)

export const useAllFlashcardGroups = (): {
	groups: FlashcardGroupSummary[]
	isLoading: boolean
} => {
	const convexGroups = useQuery(api.flashcardContent.list)

	const merged = useMemo(() => {
		const dynamic = (convexGroups ?? []).map(mapConvexFlashcardGroupSummary)
		const convexIds = new Set(dynamic.map((g) => g.id))
		const filtered = staticGroups.filter((g) => !convexIds.has(g.id))
		return [...filtered, ...dynamic]
	}, [convexGroups])

	return { groups: merged, isLoading: convexGroups === undefined }
}
