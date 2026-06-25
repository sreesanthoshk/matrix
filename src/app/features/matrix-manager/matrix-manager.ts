import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface MatrixRecord {
  id: number;
  size: number;
  savedAt: string;
  matrix: number[][];
}

@Component({
  selector: 'app-matrix-manager',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './matrix-manager.html',
  styleUrl: './matrix-manager.scss'
})
export class MatrixManager {

  n: number = 0;

  matrix: number[][] = [];
savedMatrix: number[][] = [];

savedMatrices: MatrixRecord[] = [];

  isEditMode = true;

  lastSavedTime: string = '';

  selectedMatrixId: number | null = null;
  isNewMatrix = true;
  

 generateMatrix(): void {

  if (!this.n) {
    alert('Please enter matrix size');
    return;
  }

  if (this.n < 1 || this.n > 10) {
    alert('Matrix size must be between 1 and 10');
    return;
  }

  this.isNewMatrix = true;

  this.selectedMatrixId = null;

  this.isEditMode = true;

  this.matrix = [];

  for (let i = 0; i < this.n; i++) {

    const row: number[] = [];

    for (let j = 0; j < this.n; j++) {
      row.push(0);
    }

    this.matrix.push(row);
  }
}

  saveMatrix(): void {

  const matrixRecord: MatrixRecord = {

    id: Date.now(),

    size: this.n,

    savedAt: new Date().toLocaleString(),

    matrix: this.matrix.map(row => [...row])

  };

  this.savedMatrices.push(matrixRecord);

  localStorage.setItem(
    'savedMatrices',
    JSON.stringify(this.savedMatrices)
  );

  this.selectedMatrixId = matrixRecord.id;

  this.savedMatrix =
    matrixRecord.matrix.map(row => [...row]);

  this.lastSavedTime =
    matrixRecord.savedAt;

  this.isNewMatrix = false;

  this.isEditMode = false;
}

  editMatrix(): void {

  this.matrix =
    this.savedMatrix.map(row => [...row]);

  this.isEditMode = true;
}
  updateMatrix(): void {

  if (this.selectedMatrixId === null) {
    return;
  }

  const index = this.savedMatrices.findIndex(
    item => item.id === this.selectedMatrixId
  );

  if (index === -1) {
    return;
  }

  const updatedMatrix =
    this.matrix.map(row => [...row]);

  this.savedMatrices[index].matrix =
    updatedMatrix;

  this.savedMatrices[index].savedAt =
    new Date().toLocaleString();

  localStorage.setItem(
    'savedMatrices',
    JSON.stringify(this.savedMatrices)
  );

  this.savedMatrix = updatedMatrix;

  this.lastSavedTime =
    this.savedMatrices[index].savedAt;

  this.isEditMode = false;
}
constructor() {

  const data =
    localStorage.getItem('savedMatrices');

  if(data){

    this.savedMatrices =
      JSON.parse(data);

    if(this.savedMatrices.length){

      const latest =
        this.savedMatrices[
          this.savedMatrices.length - 1
        ];

      this.viewMatrix(latest);
    }
  }
}
  reset(): void {

  this.n = 0;

  this.matrix = [];

  this.isEditMode = true;

}
  getMatrixSum(): number {

  if (!this.savedMatrix.length) {
    return 0;
  }

  return this.savedMatrix
    .flat()
    .reduce((sum, value) => sum + Number(value), 0);
}

getRowSum(row: number[]): number {

  return row.reduce(
    (sum, value) => sum + Number(value),
    0
  );
}

getColumnSum(columnIndex: number): number {

  let sum = 0;

  for (let row of this.savedMatrix) {
    sum += Number(row[columnIndex]);
  }

  return sum;
}
viewMatrix(record: MatrixRecord): void {

  this.selectedMatrixId = record.id;

  this.savedMatrix =
    record.matrix.map(row => [...row]);

  this.lastSavedTime =
    record.savedAt;

  this.n =
    record.size;

  this.isEditMode = false;
}

deleteMatrix(id: number): void {

  this.savedMatrices =
    this.savedMatrices.filter(
      matrix => matrix.id !== id
    );

  localStorage.setItem(
    'savedMatrices',
    JSON.stringify(this.savedMatrices)
  );

}
}