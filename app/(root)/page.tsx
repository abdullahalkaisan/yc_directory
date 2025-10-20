import StartupCard from "@/components/StartupCard";
import SearchForm from "../../components/SearchForm";

export default async function Home({ searchParams }: { searchParams: { query?: string } }) {
  const { query } = await searchParams;

  const posts = [{
    _createdAt: new Date(),
    views:55,
    author:{_id:1, name:"Kaisan"},
    _id:1,
    description:"This is a description",
    title:"This is a title",
    image:"https://c02.purpledshub.com/uploads/sites/41/2024/10/Ameca-robot.jpg?webp=1&w=1200",
    category:"Robot"
  }]



  return (
    <>
      <section className="pink_container">
        <h1 className="heading">
          Pitch Your Startup, <br /> Connect With Entrepreneurs
        </h1>
        <p className="sub-heading !max-w-3xl">
          Submit Ideas, Vote on Pitches, and Get Noticed in Virtual
          Competitions.
        </p>
        <SearchForm query={query} />
      </section>
      <section className="section_container">
        <p className="text-30-semibold">
          {query ? `Search results for "${query}"` : "All Startups"}
        </p>
        <ul className="mt-7 card_grid">
          {posts?.length > 0 ? (
            posts.map((item: StartupCardType, index: number) => (
              <StartupCard key={item?._id} item={item} />
            ))
          ) : (
            <p className="no-results">No startups found</p>
          )}
        </ul>
      </section>
    </>
  );
}
