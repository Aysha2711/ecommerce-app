export function up(knex) {
  return knex.schema.createTable("admins", (table) => {
    table.increments("id").primary();
    table.string("full_name").notNullable();
    table.string("email").notNullable().unique();
    table.string("password").notNullable();
    table.timestamps(true, true);
  });
}

export function down(knex) {
  return knex.schema.dropTableIfExists("admins");
}
