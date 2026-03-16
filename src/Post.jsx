

export default function ({post}) {
  const {title,body,userId} = post
  return (
    <div>
      <h3>{ post.title}</h3>
      <p>{ post.body}</p>
      <p>{ post.userId}</p>
    </div>
  )
}