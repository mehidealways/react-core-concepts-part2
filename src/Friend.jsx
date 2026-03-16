

export default function Friend({ friend }) {
  console.log(friend);
  const {name,email,website} = friend;
  return (
    <div>
      <h4>Name: {name} </h4>
      <p>email: { email}</p>
      <p>website: { website}</p>
    </div>
  )
}