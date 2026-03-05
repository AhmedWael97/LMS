import { DataSource } from "typeorm";
import { User } from "./entity/user.entity";

export const UserProviders = [
    {
        provide: 'USER_REPO',
        useFactory: (dataSource: DataSource) => dataSource.getRepository(User),
        inject: ['DATA_SOURCE'],
    },
];
