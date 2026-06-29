import './App.css';
import IssueList from './components/IssueList';
import IssueTable from './components/IssueTable';
import IssueAdd from './components/IssueAdd';

function App() {
  return (
    <>
      <IssueList/>
      <IssueTable/>
      <IssueAdd/>
    </>
  );
}

export default App;