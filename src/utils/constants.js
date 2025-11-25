export const names=['Bravoos','Riverlands','Westernlands','fffff'];
export const getRundomIndex= bound=>Math.trunc(Math.random()*bound);
export const getBank = index => ({name: names[index]});