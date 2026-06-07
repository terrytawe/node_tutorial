const name = 'Terence T Makamure'
const tutorial = 'Node JS Tutorial'

// Every file is a module and this is how we export things from a module to be used in other files. 
// We can export variables, functions, objects, etc. In this case, we are exporting the name and tutorial variables.
module.exports = {
    name,
    tutorial
}