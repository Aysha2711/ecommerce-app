export function up(knex) {
  return knex.schema.createTable("products", (table) => {
    table.increments("id").primary();
    table.string("name").notNullable();
    table.string("category").notNullable();
    table.decimal("price", 10, 2).notNullable();
    table.integer("stock").notNullable().defaultTo(0);
    table.text("description").notNullable();
    table.json("images").nullable(); // ✅ store image array as JSON
    table.timestamps(true, true);
  });
}

export function down(knex) {
  return knex.schema.dropTableIfExists("products");
}
