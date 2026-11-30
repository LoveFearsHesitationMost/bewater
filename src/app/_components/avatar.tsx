type Props = {
  name: string
  picture: string
}

const Avatar = ({ name, picture }: Props) => {
  return (
    <div className="flex items-center">
      <img
        src={picture}
        className="w-10 h-10 rounded-full mr-3 border border-slate-image"
        alt={name}
      />
      <div className="font-body text-ui-inline font-medium text-text-secondary">
        {name}
      </div>
    </div>
  )
}

export default Avatar
