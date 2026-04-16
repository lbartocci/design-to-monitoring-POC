-- Enable the pgvector extension to work with embedding vectors
create extension vector
with
  schema extensions;

create table ssd_docs (
  id uuid primary key default gen_random_uuid(),
  chunk text,
  embedding vector(1536), -- matches Azure OpenAI embedding size
  metadata jsonb
);

-- Create a helper function for semantic search
create or replace function match_documents(
  query_embedding vector(1536),  -- adjust dimension to match your model
  match_count int default 5,
  filter jsonb default '{}'      -- optional metadata filter
)
returns table (
  id uuid,
  content text,
  metadata jsonb,
  similarity float
)
language plpgsql
AS $$
begin
  return query
  select
    documents.id,
    documents.content,
    documents.metadata,
    1 - (documents.embedding <=> query_embedding) as similarity
  from documents
  where (filter = '{}' or documents.metadata @> filter)
  order by documents.embedding <=> query_embedding
  limit match_count;
end;$$;