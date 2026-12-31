//Stack(Primitve type values)


let Name = "Zen"
let anothername = Name

//this anothername is a COPY of the name, the orignal name hasnt changed anything. 
//even if we change another name once again that would not effect Name.

anothername = "Changed"

console.table([Name, anothername])

/* output: 
┌─────────┬───────────┐
│ (index) │  Values   │
├─────────┼───────────┤
│    0    │   'Zen'   │
│    1    │ 'Changed' │
└─────────┴───────────┘
*/