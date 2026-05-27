import { Column, Model, Table } from 'sequelize-typescript';

@Table
export class Location extends Model {
  @Column
  name: string;

  @Column
  address: string;
}
