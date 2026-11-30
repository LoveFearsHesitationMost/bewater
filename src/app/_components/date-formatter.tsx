import { parseISO, format } from "date-fns"
import { zhCN } from "date-fns/locale"

type Props = {
  dateString: string
}

const DateFormatter = ({ dateString }: Props) => {
  const date = parseISO(dateString)
  return (
    <time
      dateTime={dateString}
      className="font-mono text-meta-nano uppercase tracking-mono-sm text-text-secondary"
    >
      {format(date, "PPP", { locale: zhCN })}
    </time>
  )
}

export default DateFormatter
