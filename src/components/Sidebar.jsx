import "./Sidebar.css"

function Sidebar({count ,list, OnTaskClick,setLists,search,setSearch,tags,setTags}) {
    const handleAddList = () => {
const name = prompt("List name:");
if (!name) return;
setLists(list =>
    {   const exists = list.some(t=>t.name===name)
        if(exists) return list
        return [...list, { name }]});
};

const handlelist = (e,id) =>{
    e.stopPropagation();
    setLists(list.filter(list => list.name !== id))
    OnTaskClick("Sticky Wall")
}

const handletag = (e,id) =>{
    e.stopPropagation()
    setTags(tags.filter(tags=>tags !== id))
    OnTaskClick("Sticky Wall")
}

const handleAddTags = ()=>{
    const name = prompt("Tag name");
    if(!name) return;
    setTags(tags =>{const exists = tags.some(t=> t===name)
        if(exists) return tags
        return [...tags,name]
    })
}

    return (
        <aside className="sidebar"> 
            <div className="Menu">
                <h2>Menu</h2>
            </div>
            
            <div className="searchbar">
                <i className="Search-icon">Q</i>
                <input type="search" placeholder="Search title,content,tag" value ={search} onChange={(e) => setSearch(e.target.value)}/>
            </div>

            <h4>TASKS</h4>
            <ul>
                <li className="Upcomming" onClick={() => OnTaskClick("Upcoming")}>
                    <i className="icon">⏳</i>
                    <span>Upcoming</span>
                    <span className="count">{count.upcoming}</span>
                </li>
                <li className="Today" onClick={() => OnTaskClick("Today")}>
                    <i className="icon">📅</i>
                    <span>Today</span>
                    <span className="count">{count.today}</span>
                </li>
                <li className="Calender" onClick={() => OnTaskClick("Calender")}>
                    <i className="icon">🗓️</i>
                    <span>Calendar</span>
                </li>
                <li className="Sticky-wall" onClick={() => OnTaskClick("Sticky Wall")}> 
                    <i className="icon">📌</i>
                    <span>Sticky Wall</span>
                    <span className="count">{count.general}</span>
                </li>
            </ul>

            <h4>LISTS</h4> 
            <ul>
                <li className="Personal" onClick={() => OnTaskClick("Personal")}>
                    <i className="icon list-color-personal"></i>
                    <span>Personal</span>
                    <span className="count">{count.personal}</span>
                </li>
                <li className="Work" onClick={() => OnTaskClick("Work")}>
                    <i className="icon list-color-work"></i>
                    <span>Work</span>
                    <span className="count">{count.work}</span>
                </li>
                
                {list.map(list=>{return(
                    <li className="list" key={list.name} onClick={()=>{OnTaskClick(list.name)}}>
                    <i className="icon list-color-list"></i>
                    <span>{list.name}</span>
                    <i className="delete-list" onClick={(e)=>{handlelist(e,list.name)}}>🗑️</i>
                    </li>)
})}
                <li className="New-list add-list" onClick={()=>{handleAddList()}}>
                    <i className="icon">+</i>
                    <span>Add New List</span>
                </li>
            </ul>
            
            <h4>TAGS</h4>
            <div className="tags-container">
                {tags.map(tags=>{return(<><span className="Tag" key = {tags} onClick={() => OnTaskClick(tags)}>{`${tags}`}</span>
            <i className="delete-tag" onClick={(e)=>{handletag(e,tags)}}>🗑️</i></>
            )})}
                <span className="Tag add-tag" onClick={handleAddTags}>+ Add Tag</span>
            </div>
        </aside>
    )
}

export default Sidebar