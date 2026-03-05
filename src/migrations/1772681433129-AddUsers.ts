import { MigrationInterface, QueryRunner } from "typeorm";

export class AddUsers1772681433129 implements MigrationInterface {
    name = 'AddUsers1772681433129'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX \`book-title-index\` ON \`book\``);
        await queryRunner.query(`ALTER TABLE \`book\` CHANGE \`tite\` \`title\` varchar(255) NOT NULL`);
        await queryRunner.query(`CREATE TABLE \`user\` (\`id\` int NOT NULL AUTO_INCREMENT, \`username\` varchar(255) NOT NULL, \`password\` varchar(255) NOT NULL, UNIQUE INDEX \`IDX_78a916df40e02a9deb1c4b75ed\` (\`username\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`brrowering_proccess\` ADD \`returned\` tinyint NOT NULL DEFAULT 0`);
        await queryRunner.query(`ALTER TABLE \`brrowering_proccess\` ADD \`brrower_id\` int NULL`);
        await queryRunner.query(`ALTER TABLE \`brrowering_proccess\` ADD \`book_id\` int NULL`);
        await queryRunner.query(`ALTER TABLE \`book\` DROP COLUMN \`title\``);
        await queryRunner.query(`ALTER TABLE \`book\` ADD \`title\` varchar(255) NOT NULL`);
        await queryRunner.query(`CREATE INDEX \`book-title-index\` ON \`book\` (\`title\`)`);
        await queryRunner.query(`ALTER TABLE \`brrowering_proccess\` ADD CONSTRAINT \`FK_de4e5f15b591923d86dbf9a71f9\` FOREIGN KEY (\`brrower_id\`) REFERENCES \`brrower\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`brrowering_proccess\` ADD CONSTRAINT \`FK_f1e5cececbb4bdf347f007e06e2\` FOREIGN KEY (\`book_id\`) REFERENCES \`book\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`brrowering_proccess\` DROP FOREIGN KEY \`FK_f1e5cececbb4bdf347f007e06e2\``);
        await queryRunner.query(`ALTER TABLE \`brrowering_proccess\` DROP FOREIGN KEY \`FK_de4e5f15b591923d86dbf9a71f9\``);
        await queryRunner.query(`DROP INDEX \`book-title-index\` ON \`book\``);
        await queryRunner.query(`ALTER TABLE \`book\` DROP COLUMN \`title\``);
        await queryRunner.query(`ALTER TABLE \`book\` ADD \`title\` varchar(255) NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`brrowering_proccess\` DROP COLUMN \`book_id\``);
        await queryRunner.query(`ALTER TABLE \`brrowering_proccess\` DROP COLUMN \`brrower_id\``);
        await queryRunner.query(`ALTER TABLE \`brrowering_proccess\` DROP COLUMN \`returned\``);
        await queryRunner.query(`DROP INDEX \`IDX_78a916df40e02a9deb1c4b75ed\` ON \`user\``);
        await queryRunner.query(`DROP TABLE \`user\``);
        await queryRunner.query(`ALTER TABLE \`book\` CHANGE \`title\` \`tite\` varchar(255) NOT NULL`);
        await queryRunner.query(`CREATE INDEX \`book-title-index\` ON \`book\` (\`tite\`)`);
    }

}
