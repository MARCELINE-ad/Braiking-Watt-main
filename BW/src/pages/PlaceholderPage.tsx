
type PlaceholderPageProps = {
  title: string
}

function PlaceholderPage({ title }: PlaceholderPageProps) {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-gray-900">
        {title}
      </h1>

      <p className="mt-3 text-gray-600">
        Не робит.
      </p>
    </div>
  )
}

export default PlaceholderPage
