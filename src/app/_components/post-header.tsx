import Avatar from "./avatar"
import CoverImage from "./cover-image"
import DateFormatter from "./date-formatter"
import { PostTitle } from "@/app/_components/post-title"
import { type Author } from "@/interfaces/author"

type Props = {
  title: string
  coverImage: string
  date: string
  author: Author
}

export function PostHeader({ title, coverImage, date, author }: Props) {
  return (
    <>
      <div data-transition>
        <PostTitle>{title}</PostTitle>
      </div>
      <div data-transition className="hidden md:block md:mb-12">
        <Avatar name={author.name} picture={author.picture} />
      </div>
      {coverImage && (
        <div data-transition className="mb-8 md:mb-16 sm:mx-0">
          <CoverImage title={title} src={coverImage} />
        </div>
      )}
      <div className="flex w-full">
        <div data-transition className="max-w-2xl w-full mx-auto">
          <div className="block md:hidden mb-6">
            <Avatar name={author.name} picture={author.picture} />
          </div>
          <div className="mb-6">
            <DateFormatter dateString={date} />
          </div>
        </div>
        <div className="not-md:hidden w-52"></div>
      </div>
    </>
  )
}
