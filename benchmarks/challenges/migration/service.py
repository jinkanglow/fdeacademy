def migration(db):
    """Rename the name column for the new client."""
    db.execute('ALTER TABLE users RENAME COLUMN name TO display_name')

