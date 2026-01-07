import asyncio
import asyncpg

async def create_db():
    # Jab pg_hba.conf mein 'trust' kar diya ho, toh password khali rakhein
    DB_PASSWORD = '' 

    try:
        # 1. Default 'postgres' db se connect karein
        conn = await asyncpg.connect(
            user='postgres', 
            password=DB_PASSWORD, 
            host='127.0.0.1'
        )
        
        # 2. Check karein kya 'todo_db' database maujood hai?
        db_exists = await conn.fetchval("SELECT 1 FROM pg_database WHERE datname = 'todo_db'")
        
        if not db_exists:
            # Database create karein
            await conn.execute('CREATE DATABASE todo_db')
            print("✅ MISSION SUCCESS: 'todo_db' successfully created!")
        else:
            print("ℹ️ INFO: 'todo_db' already exists.")
            
        await conn.close()
        
    except Exception as e:
        print(f"❌ MISSION FAILED: {e}")
        print("\n--- QUICK CHECK ---")
        print("1. Kya apne pg_hba.conf save karke PostgreSQL Service RESTART ki?")
        print("2. Kya Windows Services mein PostgreSQL 'Running' hai?")

if __name__ == "__main__":
    asyncio.run(create_db())