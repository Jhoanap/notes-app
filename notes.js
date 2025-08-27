const fs = require('fs')// require the file system module
const chalk = require('chalk')//require chalk for colored txt in terminal

//ceates new note
const addNote = (title, body) =>{ 
    const notes = loadNotes()// load existing notes
    //const duplicateNotes = notes.filter((note) => note.title === title)
    /*const duplicateNotes = notes.filter(function (note) {
        return note.title === title
    })*/
   const duplicate = notes.find((note) => note.title === title) //looks for duplicates using .find array method
    if (duplicateNote === undefined) { // if not found, add note, using array method push 
    notes.push({
        title: title,
        body: body
    })
   saveNotes(notes)
    console.log(chalk.green.inverse('New note added!'))  //prints message with green background in terminal 
    }else{
       console.log(chalk.red.inverse('Note title taken!')) // if duplicate, print message with red background
    }
}

const removeNote = (title) => {
    const notes = loadNotes() //loads notes 
    const notesToKeep =  notes.filter ((note) => note.title != title) //filter outs note with matching title
//if length of original note greater then notesToKeep, then note removed 
    if (notes.length > notesToKeep.length) { 
        console.log(chalk.green.inverse('Note removed!'))
        saveNotes(notesToKeep)
    } else {
        console.log(chalk.red.inverse('No note found!')) // if note not found, print message 
    }
   
}

const listNotes = () => {
    const notes = loadNotes()
    console.log(chalk.inverse('Your notes')) 
    notes.forEach((note) => { // loops through notes and prints title of each note 
        console.log(note.title)
    })
}

const readNote = (title) => {
    const notes = loadNotes() 
    const note = notes.find((note) => note.title === title) //looks for note with same title

    if (note) {
        console.log(chalk.inverse(note.title))// if found prints title & body
        console.log(note.body)
    }else{
        console.log(chalk.red.inverse('Note not found!')) //if not found, prints message
    }
}

const saveNotes = (notes)  =>{
    const dataJSON = JSON.stringify(notes)// converts to json string 
    fs.writeFileSync('notes.json', dataJSON) // write to file (filename, data)
}



const loadNotes = ()  => {

    try {// if any of these 3 lines of code fails, the catch block will run
        const dataBuffer = fs.readFileSync('notes.json')//reads file and returns buffer
        const dataJSON = dataBuffer.toString()//converts buffer to string 
        return JSON.parse(dataJSON)
    } catch (e) {
        return []// if there is an error, return empty array
    }
}
module.exports = {
    addNote: addNote,
    removeNote: removeNote, 
    listNotes: listNotes,
    readNote: readNote

}//exporting an object with 4 properties,