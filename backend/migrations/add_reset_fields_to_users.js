export const up = function(knex) {
  return knex.schema.table('users', function(table) {
    table.string('reset_token').nullable();
    table.datetime('reset_expires').nullable();
  });
};

export const down = function(knex) {
  return knex.schema.table('users', function(table) {
    table.dropColumn('reset_token');
    table.dropColumn('reset_expires');
  });
};