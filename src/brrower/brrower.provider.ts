import { DataSource } from "typeorm";
import { Brrower } from "./entity/brrower.entity";

 

export const BrrowerProvider = [
    {
        provide: 'BRROWER_REPO',
        useFactory: (dataSource: DataSource) => dataSource.getRepository(Brrower),
        inject: ['DATA_SOURCE'],
    }
]