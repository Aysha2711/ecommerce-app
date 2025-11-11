export function up(knex) {
  return knex.schema.createTable("users", (table) => {
    table.increments("id").primary();
    table.string("full_name").notNullable();
    table.string("email").notNullable().unique();
    table.string("password").notNullable();
    table.timestamps(true, true); // created_at & updated_at
  });
}

export function down(knex) {
  return knex.schema.dropTableIfExists("users");
}
