import type { Doc, Id } from '../_generated/dataModel'

// Public shapes returned to clients by the content list/detail queries.
// Internal fields (_id, _creationTime, createdBy, sourcePrompt) stay on the
// server. List summaries carry `isOwner` so the client knows whether the
// viewer may delete the item.

type Viewer = Id<'users'> | null

const isOwnedBy = (createdBy: Id<'users'> | undefined, viewer: Viewer) =>
	viewer !== null && createdBy === viewer

export const toQuizSummary = (doc: Doc<'quizContent'>, viewer: Viewer) => ({
	contentId: doc.contentId,
	type: doc.type,
	category: doc.category,
	subcategory: doc.subcategory,
	difficulty: doc.difficulty,
	tags: doc.tags,
	version: doc.version,
	title: doc.title,
	questionCount: doc.questions.length,
	isOwner: isOwnedBy(doc.createdBy, viewer),
})

export const toQuizDetail = (doc: Doc<'quizContent'>) => ({
	contentId: doc.contentId,
	type: doc.type,
	category: doc.category,
	subcategory: doc.subcategory,
	difficulty: doc.difficulty,
	tags: doc.tags,
	version: doc.version,
	title: doc.title,
	questions: doc.questions,
})

export const toFlashcardGroupSummary = (
	doc: Doc<'flashcardContent'>,
	viewer: Viewer,
) => ({
	contentId: doc.contentId,
	category: doc.category,
	subcategory: doc.subcategory,
	difficulty: doc.difficulty,
	tags: doc.tags,
	version: doc.version,
	title: doc.title,
	cardCount: doc.cards.length,
	isOwner: isOwnedBy(doc.createdBy, viewer),
})

export const toFlashcardGroupDetail = (doc: Doc<'flashcardContent'>) => ({
	contentId: doc.contentId,
	category: doc.category,
	subcategory: doc.subcategory,
	difficulty: doc.difficulty,
	tags: doc.tags,
	version: doc.version,
	title: doc.title,
	cards: doc.cards,
})

export type QuizSummaryDto = ReturnType<typeof toQuizSummary>
export type QuizDetailDto = ReturnType<typeof toQuizDetail>
export type FlashcardGroupSummaryDto = ReturnType<typeof toFlashcardGroupSummary>
export type FlashcardGroupDetailDto = ReturnType<typeof toFlashcardGroupDetail>
