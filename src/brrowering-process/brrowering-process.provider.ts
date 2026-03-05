import { DataSource } from "typeorm";
import { BrroweringProccess } from "./entity/brrowering-proccess.entity";



export const BrroweringProcessProvider = {
    provide: 'BrroweringProcessRepository',
    useFactory: (dataSource: DataSource) => dataSource.getRepository(BrroweringProccess),
    inject: ['DATA_SOURCE'],
};