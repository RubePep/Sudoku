const newGrid = (size) => {
    let array = new Array(size);

    for (let i = 0; i < size; i++) {
        array[i] = new Array(size);
    }

    for (let i = 0; i < Math.pow(size, 2); i++) {
        array[Math.floor(i/size)][i%size] = CONSTANT.UNASSIGNED;
    }

    return array;
}

// Check Duplicate Numbers In Column
const isColumnSafe = (grid, column, value) => {
    for (let row = 0; row < CONSTANT.GRID_SIZE; row++) {
        if (grid[row][column] === value) return false;
    }
    return true;
}

// Check Duplicate Numbers In Row
const isRowSafe = (grid, row, value) => {
    for (let column = 0; column < CONSTANT.GRID_SIZE; column++) {
        if (grid[row][column] === value) return false;
    }
    return true;
}

// Check Duplicate Numbers In Box 
const isBoxSafe = (grid, box_row, box_column, value) => {
    for (let row = 0; row < CONSTANT.BOX_SIZE; row++) {
        for (let column = 0; column < CONSTANT.BOX_SIZE; column++) {
            if (grid[row + box_row][column + box_column] === value) return false;
        }
    }
    return true;
}

// Check In Row, Column And Box
const isSafe = (grid, row, column, value) => {
    return isColumnSafe(grid, column, value) && isRowSafe(grid, row, value) && isBoxSafe(grid, row - row%3, column - column%3, value) && value !== CONSTANT.UNASSIGNED;
}

// Find Unassigned Cell
const findUnassignedPos = (grid, pos) => {
    for (let row = 0; row < CONSTANT.GRID_SIZE; row++) {
        for (let column = 0; column < CONSTANT.GRID_SIZE; column++) {
            if (grid[row][column] === CONSTANT.UNASSIGNED) {
                pos.row = row;
                pos.column = column;
                return true;
            }
        }
    }
    return false;
}

// Shuffle Array
const shuffleArray = (array) => {
    let current_index = array.length;

    while (current_index !== 0) {
        let random_index = Math.floor(Math.random() * current_index);
        current_index -= 1;

        let temp = array[current_index];
        array[current_index] = array[random_index];
        array[random_index] = temp;
    }

    return array;
}

// Check Puzzle Is Complete
const isFullGrid = (grid) => {
    return grid.every((row, i) => {
        return row.every((value, j) => {
            return value !== CONSTANT.UNASSIGNED;
        });
    });
}

const sudokuCreate = (grid) => {
    let unassigned_pos = {
        row: -1,
        column: -1,
    }

    if (!findUnassignedPos(grid, unassigned_pos)) return true;

    let number_list = shuffleArray([...CONSTANT.NUMBERS]);

    let row = unassigned_pos.row;
    let column = unassigned_pos.column;

    number_list.forEach((num, i) => {
        if (isSafe(grid, row, column, num)) {
            grid[row][column] = num;

            if (isFullGrid(grid)) {
                return true;
            } else {
                if (sudokuCreate(grid)) {
                    return true;
                }
            }

            grid[row][column] = CONSTANT.UNASSIGNED;
        }
    });

    return isFullGrid(grid);
}

const sudokuCheck = (grid) => {
    let unassigned_pos = {
        row: -1,
        column: -1,
    }

    if (!findUnassignedPos(grid, unassigned_pos)) return true;

    grid.forEach((row, i) => {
        row.forEach((num, j) => {
            if (isSafe(grid, i, j, num)) {
                if (isFullGrid(grid)) {
                return true;
            } else {
                if (sudokuCreate(grid)) {
                    return true;
                }
            }
        }
        })
    })

    return isFullGrid(grid);
}

const rand = () => Math.floor(Math.random() * CONSTANT.GRID_SIZE);

const removeCells = (grid, level) => {
    let res = [...grid];
    let attempts = level;
    while (attempts > 0) {
        let row = rand();
        let column = rand();
        while (res[row][column] === 0) {
            row = rand();
            column = rand();
        }
        res[row][column] = CONSTANT.UNASSIGNED;
        attempts--;
    }
    return res;
}

// Generate Sudoku Base On Level
const sudokuGen = (level) => {
    let sudoku = newGrid(CONSTANT.GRID_SIZE);
    let check = sudokuCreate(sudoku);
    if (check) {
        let question = removeCells(sudoku, level);
        return {
            original: sudoku,
            question: question
        }
    }
    return undefined;
}

