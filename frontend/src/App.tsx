import './App.css'
import data from './CollegeBasketballTeams.json'

function Header(){
  return(
    <>
      <h1>March Madness is Here</h1>
      <h2>View the NCAA Basketball Colleges</h2>
    </>
  );
}

function College({school, name, state, city}: {school: string, name: string, state: string, city: string}){
  return(
    <>
      <h2>{school}</h2>
      <h3>Mascot: {name}</h3>
      <h3>Location: {city}, {state}</h3>
    </>
  );
}

function CollegeList(){
  return(
    <>
      {// This is where we will fetch the college data and map it to College components
        data.teams.map((singleCollege) => (<College {...singleCollege}/>))
      }
    </>
  )
};

function App() {
  return (
    <>
      <Header />
      <CollegeList />
    </>
  )
}

export default App
