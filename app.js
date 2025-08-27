
const chalk = require('chalk')
const notes = require('./notes.js')
const yargs  = require('yargs')

//const command = process.argv[2]
yargs.version('1.1.0')
//console.log(yargs.argv)
// Customize yargs version
// startyargs.version('1.1.0')


// Create add command
yargs.command({
    command: 'add',
    describe: 'Add a new note',
   builder: {
        title: {
            describe: 'Note title',
            demandOption: true,
            type: 'string'
        },
        body: {
            describe: 'Note body',
            demandOption: true,
            type: 'string'
        }
    },

    handler(argv) {
       notes.addNote(argv.title, argv.body)
    }
})

// Create remove command
yargs.command({
    command: 'remove',
    describe: 'Remove a note',
    builder: {
        title: {
           describe: "Note title",
           demandOption:true,
           type: 'string'
            
        }
    },
    handler(argv) {
        notes.removeNote(argv.title)
    }   
})


// Create list command
yargs.command({
    command: 'list',
    describe: 'List your notes',
    handler() {
        notes.listNotes()
    }   
})
// Create read command
yargs.command({
    command: 'read',
    describe: 'Read a note',
    builder: {
        title: {
            describe:'Note title',
            demandOption: true,
            type: 'string'
        }
    },
    handler(argv) {
        notes.readNote(argv.title)
    }   
})


yargs.parse()// goes through the process of parsing all arguments

/*if (command === 'add') {
    console.log('Adding note!')
} else if (command === 'remove') {
    console.log('Removing note!')
}*/
//console.log(yargs.argv)//