import { IsNotEmpty } from 'class-validator';
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Categoria } from '../../categoria/entities/categoria.entity';

@Entity({ name: 'tb_produtos' })
export class Produto {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 150, nullable: false })
  @IsNotEmpty()
  nome: string;

  @Column('decimal', { precision: 10, scale: 2 })
  @IsNotEmpty()
  preco: number;

  @Column({ length: 255 })
  @IsNotEmpty()
  descricao: string;

  @Column()
  @IsNotEmpty()
  quantidade: number;

  @ManyToOne(() => Categoria, (categoria) => categoria.produtos, {
    onDelete: 'SET NULL',
  })
  categoria: Categoria;
}
