import { MigrationInterface, QueryRunner } from "typeorm";

export class Y1776854586138 implements MigrationInterface {
    name = 'Y1776854586138'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`test\` ADD \`y\` varchar(255) NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`test\` DROP COLUMN \`y\``);
    }

}
