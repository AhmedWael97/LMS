import { MigrationInterface, QueryRunner } from "typeorm";

export class InitSchema1772678362262 implements MigrationInterface {
    name = 'InitSchema1772678362262'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`book\` (\`id\` int NOT NULL AUTO_INCREMENT, \`tite\` varchar(255) NOT NULL, \`author\` varchar(255) NOT NULL, \`ISBN\` int NOT NULL, \`available_qty\` int NOT NULL, \`shelf_location\` varchar(255) NOT NULL, \`taken\` tinyint NOT NULL, INDEX \`book-title-index\` (\`tite\`), INDEX \`book-author-index\` (\`author\`), INDEX \`book-ISBN-index\` (\`ISBN\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`brrower\` (\`id\` int NOT NULL AUTO_INCREMENT, \`name\` varchar(255) NOT NULL, \`email\` varchar(255) NOT NULL, \`phone\` varchar(255) NOT NULL, \`registered_date\` datetime NOT NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`brrowering_proccess\` (\`id\` int NOT NULL AUTO_INCREMENT, \`brrow_date\` datetime NOT NULL, \`return_date\` datetime NOT NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE \`brrowering_proccess\``);
        await queryRunner.query(`DROP TABLE \`brrower\``);
        await queryRunner.query(`DROP INDEX \`book-ISBN-index\` ON \`book\``);
        await queryRunner.query(`DROP INDEX \`book-author-index\` ON \`book\``);
        await queryRunner.query(`DROP INDEX \`book-title-index\` ON \`book\``);
        await queryRunner.query(`DROP TABLE \`book\``);
    }

}
