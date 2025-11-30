import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Sidebar from './components/Sidebar'
import Stickywall from './components/Stickywall.jsx'
import Today from './components/Today.jsx'
import Upcoming from './components/Upcoming.jsx'
import Personal from './components/Personal.jsx'
import Work from './components/Work.jsx'
import List from './components/list.jsx'
import Tag from './components/Tag.jsx'
import CalenderPage from './components/CalenderPage.jsx'

const getTodayDateString = () => {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

function App() {
  const [currentPage, setCurrentPage] = useState(() => {
    const saved = localStorage.getItem("currentPage");
    return saved || "Sticky Wall";
  });
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("notes");
    return saved ? JSON.parse(saved) : [];
  });
  const [lists, setLists] = useState(() => {
    const saved = localStorage.getItem("lists")
    return saved ? JSON.parse(saved) : []
  });
  const [tags, setTags] = useState(() => {
    const saved = localStorage.getItem("tags")
    return saved ? JSON.parse(saved) : []
  });
  const [today, setToday] = useState(getTodayDateString());
  useEffect(() => {
    localStorage.setItem("currentPage", currentPage);
  }, [currentPage]);
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);
  useEffect(() => {
    localStorage.setItem("lists", JSON.stringify(lists));
  }, [lists]);
  useEffect(() => {
    localStorage.setItem("tags", JSON.stringify(tags));
  }, [tags]);

  const [search, setSearch] = useState("");
  const searchLower = search.toLowerCase();

  const matchesSearch = (note) => {
    if (!searchLower) return true; // empty search = show all
    const title = note.title?.toLowerCase() || "";
    const content = note.content?.toLowerCase() || "";
    const tag = note.tag?.toLowerCase() || "";
    return (
      title.includes(searchLower) ||
      content.includes(searchLower) ||
      tag.includes(searchLower)
    );
  };

  useEffect(() => {
    const now = new Date();
    const nextMidnight = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() + 1,
      0, 0, 0, 0
    );
    const msUntilMidnight = nextMidnight.getTime() - now.getTime();

    const timeoutId = setTimeout(() => {
      setToday(getTodayDateString());
    }, msUntilMidnight);

    return () => {
      clearTimeout(timeoutId);
    };
  }, []);

  const todayNotes = notes.filter(note => {
    if (!note.dueTime) return false;
    const noteDate = note.dueTime.split("T");
    return noteDate[0] === today && matchesSearch(note);
  });

  const UpcomingNotes = notes.filter(note => {
    if (!note.dueTime) return false;
    const noteDate = note.dueTime.split("T");
    return noteDate[0] > today && matchesSearch(note);
  });

  const GeneralNotes = notes.filter(note => {
    if (!note.type) return false
    return note.type === "General" && matchesSearch(note)
  })

  const WorkNotes = notes.filter(note => {
    if (!note.type) return false
    return note.type === "Work" && matchesSearch(note)
  })

  const PersonalNotes = notes.filter(note => {
    if (!note.type) return false
    return note.type === "Personal" && matchesSearch(note)
  })

  const count = {
    personal: PersonalNotes.length,
    work: WorkNotes.length,
    general: GeneralNotes.length,
    upcoming: UpcomingNotes.length,
    today: todayNotes.length
  }

  const handleTaskClick = (label) => {
    setCurrentPage(label);
  }

  const customListNotes = notes.filter(note => {
    if (!note.type) return false;
    return note.type === currentPage && matchesSearch(note);
  });

  const customTagNotes = notes.filter(note => {
    if (!note.tag) return false
    return note.tag === currentPage && matchesSearch(note)
  })

  return (
    <div className="side">
      <div>
        <Sidebar
          count={count} list={lists} OnTaskClick={handleTaskClick} setLists={setLists} search={search} setSearch={setSearch} tags={tags} setTags={setTags} />
      </div>
      <div className="main-content">
        {currentPage === "Sticky Wall" && <Stickywall prev={notes} notes={GeneralNotes} setNotes={setNotes} today={today} list={lists} tags={tags} />}
        {currentPage === "Personal" && <Personal prev={notes} notes={PersonalNotes} setNotes={setNotes} today={today} list={lists} tags={tags} />}
        {currentPage === "Work" && <Work prev={notes} notes={WorkNotes} setNotes={setNotes} today={today} list={lists} tags={tags} />}
        {currentPage === "Today" && <Today prev={notes} notes={todayNotes} setNotes={setNotes} list={lists} tags={tags} />}
        {currentPage === "Upcoming" && <Upcoming prev={notes} notes={UpcomingNotes} setNotes={setNotes} list={lists} tags={tags} />}
        {!["Sticky Wall", "Personal", "Work", "Today", "Upcoming", "Calender"].includes(currentPage) && !tags.includes(currentPage) && (
          <List prev={notes} notes={customListNotes} setNotes={setNotes} today={today} ListName={currentPage} lists={lists} tags={tags} />
        )}
        {tags.includes(currentPage) && (<Tag prev={notes} notes={customTagNotes} setNotes={setNotes} TagName={currentPage} list={lists} tags={tags} />)}
        {currentPage === "Calender" && <CalenderPage prev={notes} setNotes={setNotes} list={lists} tags={tags} today={today} />}
      </div>
    </div>
  )
}

export default App
