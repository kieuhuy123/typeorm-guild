import { MigrationInterface, QueryRunner } from "typeorm";

export class Test1776854328458 implements MigrationInterface {
    name = 'Test1776854328458'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`test\` (\`id\` int NOT NULL AUTO_INCREMENT COMMENT 'id of test', \`x_1\` text NOT NULL, \`x2\` varchar(15) NOT NULL DEFAULT 'x_2', UNIQUE INDEX \`IDX_f90fffe3ca83ac3ae33d794580\` (\`x2\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX \`IDX_f90fffe3ca83ac3ae33d794580\` ON \`test\``);
        await queryRunner.query(`DROP TABLE \`test\``);
    }

}
