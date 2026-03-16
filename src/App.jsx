import './App.css';
import Counter from './Counter';
import Batsman from './Batsman';
import Users from './Users';
import Friends from './Friends';
import Posts from './Posts'; 
import { Suspense } from 'react';

// const fetchUsers = fetch('https://jsonplaceholder.typicode.com/users')
// .then(res =>res.json())
// const fetchFriends = async ()=>{
//   const res = await fetch('https://jsonplaceholder.typicode.com/users')
//   return res.json()
// }

const fetchPosts = async () => {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts');
  return res.json();
};

function App() {
  // const friendsPromise = fetchFriends();
  const postPromise = fetchPosts()
  function handleClick() {
    alert('I am Click');
  }
  const handleClick2 = () => {
    alert('Clicked 2 Is work');
  };
  const handleClick3 = num => {
    const newNum = num + 5;
    alert(newNum);
  };
  const handleClick4 = () => {
    alert(' Work hard and Achive your Goal');
  };

  return (
    <>
      <section id="center">
        <div>
          <h1>Get started</h1>

          <Suspense fallback={<h4>Posts are coming soon.......</h4>}>
            <Posts postPromise={postPromise}></Posts>
          </Suspense>

          {/* <Suspense fallback="Loading..."> 
            <Users fetchUsers={fetchUsers}></Users>
          </Suspense> */}

          {/* <Suspense fallback="friends are coming for treat....">
            <Friends friendsPromise={friendsPromise}></Friends>
          </Suspense>

          <Batsman></Batsman>
          <Counter></Counter> */}
          <button className="btn" onClick={handleClick}>
            Click Me
          </button>
          <button className="btn" onClick={handleClick2}>
            Click Me 2
          </button>

          {/* Wrap with  Arrow Function  */}
          {/* <button className="btn" onClick={() => handleClick3(9)}>
            Click Me 3
          </button>
          <button className="btn" onClick={handleClick4}>
            Click Me 4
          </button> */}
        </div>
      </section>
    </>
  );
}

export default App;
