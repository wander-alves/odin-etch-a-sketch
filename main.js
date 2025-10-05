const grid = document.querySelector('.grid');

function createGrid(items = 16){
  if(items > 100){
    alert('Max of items exceed. Setting grid to 100x100.')
    items = 100;
  }else if(!items || items < 16){
    alert('Invalid grid size. Setting grid to 16x16.')
    items = 16;
  }
  const celSize = 20;
  const gridSize = items * celSize;
  grid.style.width = `${gridSize}px`;
  grid.innerHTML = '';
  for(let i = 0; i < (items * items); i++){
    const div = document.createElement('div');
    div.classList.add('cel');
    div.style.width = `${celSize}px`;
    div.style.height = `${celSize}px`;
    grid.append(div);
    div.addEventListener('mouseleave', (e)=> {
      e.target.style.backgroundColor = '#000'
    })
  }
}

function updateGrid(){
  const gridSize= prompt('Insert a value between 16 and 100:');
  createGrid(gridSize)
}

createGrid();