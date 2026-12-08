import type {
	FlashcardGroup as StaticFlashcardGroup,
	Quiz as StaticQuiz,
} from 'content-collections'
import type {
	FlashcardGroup,
	FlashcardGroupSummary,
	Quiz,
	QuizSummary,
} from '@/types/content'
import type {
	FlashcardGroupDetailDto,
	FlashcardGroupSummaryDto,
	QuizDetailDto,
	QuizSummaryDto,
} from '../../../convex/lib/contentDto'

export const mapStaticQuiz = (quiz: StaticQuiz): Quiz => ({
	id: quiz.id,
	type: quiz.type,
	category: quiz.category,
	subcategory: quiz.subcategory,
	difficulty: quiz.difficulty,
	tags: quiz.tags,
	version: quiz.version,
	title: quiz.title,
	questions: quiz.questions,
	source: 'static',
	status: 'published',
})

export const mapStaticFlashcardGroup = (
	group: StaticFlashcardGroup,
): FlashcardGroup => ({
	id: group.id,
	category: group.category,
	subcategory: group.subcategory,
	difficulty: group.difficulty,
	tags: group.tags,
	version: group.version,
	title: group.title,
	cards: group.cards,
	source: 'static',
})

export const mapStaticQuizSummary = (quiz: StaticQuiz): QuizSummary => {
	const { questions, status: _, ...rest } = mapStaticQuiz(quiz)
	return { ...rest, questionCount: questions.length, isOwner: false }
}

export const mapStaticFlashcardGroupSummary = (
	group: StaticFlashcardGroup,
): FlashcardGroupSummary => {
	const { cards, ...rest } = mapStaticFlashcardGroup(group)
	return { ...rest, cardCount: cards.length, isOwner: false }
}

export const mapConvexQuiz = (dto: QuizDetailDto): Quiz => ({
	id: dto.contentId,
	type: dto.type,
	category: dto.category,
	subcategory: dto.subcategory,
	difficulty: dto.difficulty,
	tags: dto.tags,
	version: dto.version,
	title: dto.title,
	questions: dto.questions,
	source: 'convex',
	status: 'published',
})

export const mapConvexQuizSummary = (dto: QuizSummaryDto): QuizSummary => ({
	id: dto.contentId,
	type: dto.type,
	category: dto.category,
	subcategory: dto.subcategory,
	difficulty: dto.difficulty,
	tags: dto.tags,
	version: dto.version,
	title: dto.title,
	questionCount: dto.questionCount,
	isOwner: dto.isOwner,
	source: 'convex',
})

export const mapConvexFlashcardGroup = (
	dto: FlashcardGroupDetailDto,
): FlashcardGroup => ({
	id: dto.contentId,
	category: dto.category,
	subcategory: dto.subcategory,
	difficulty: dto.difficulty,
	tags: dto.tags,
	version: dto.version,
	title: dto.title,
	cards: dto.cards,
	source: 'convex',
})

export const mapConvexFlashcardGroupSummary = (
	dto: FlashcardGroupSummaryDto,
): FlashcardGroupSummary => ({
	id: dto.contentId,
	category: dto.category,
	subcategory: dto.subcategory,
	difficulty: dto.difficulty,
	tags: dto.tags,
	version: dto.version,
	title: dto.title,
	cardCount: dto.cardCount,
	isOwner: dto.isOwner,
	source: 'convex',
})
