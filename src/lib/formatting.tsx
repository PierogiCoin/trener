export function parseHashtags(text: string): string[] {
  const hashtagRegex = /#[\wąćęłńóśźżĄĆĘŁŃÓŚŹŻ]+/g
  const matches = text.match(hashtagRegex)
  return matches ? matches.map(tag => tag.toLowerCase()) : []
}

export function highlightHashtags(text: string): React.ReactNode[] {
  const parts: React.ReactNode[] = []
  const hashtagRegex = /#[\wąćęłńóśźżĄĆĘŁŃÓŚŹŻ]+/g
  
  let lastIndex = 0
  let match
  
  while ((match = hashtagRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.substring(lastIndex, match.index))
    }
    
    parts.push(
      <span key={match.index} className="text-primary font-semibold cursor-pointer hover:underline">
        {match[0]}
      </span>
    )
    
    lastIndex = match.index + match[0].length
  }
  
  if (lastIndex < text.length) {
    parts.push(text.substring(lastIndex))
  }
  
  return parts.length > 0 ? parts : [text]
}

export function formatPostContent(text: string): React.ReactNode[] {
  const lines = text.split('\n')
  return lines.map((line, i) => (
    <span key={i}>
      {highlightHashtags(line)}
      {i < lines.length - 1 && <br />}
    </span>
  ))
}

export function highlightMentions(text: string): React.ReactNode[] {
  const parts: React.ReactNode[] = []
  const mentionRegex = /@[\wąćęłńóśźżĄĆĘŁŃÓŚŹŻ]+/g
  
  let lastIndex = 0
  let match
  
  while ((match = mentionRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.substring(lastIndex, match.index))
    }
    
    parts.push(
      <span key={match.index} className="text-secondary font-semibold cursor-pointer hover:underline">
        {match[0]}
      </span>
    )
    
    lastIndex = match.index + match[0].length
  }
  
  if (lastIndex < text.length) {
    parts.push(text.substring(lastIndex))
  }
  
  return parts.length > 0 ? parts : [text]
}

export function formatPostContentWithMentions(text: string): React.ReactNode[] {
  const lines = text.split('\n')
  return lines.map((line, i) => {
    const withHashtags = highlightHashtags(line)
    const withMentions = withHashtags.map((part, j) => {
      if (typeof part === 'string') {
        return highlightMentions(part)
      }
      return part
    }).flat()
    
    return (
      <span key={i}>
        {withMentions}
        {i < lines.length - 1 && <br />}
      </span>
    )
  })
}
