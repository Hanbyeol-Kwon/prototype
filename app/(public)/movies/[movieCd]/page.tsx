export default function MoviePage({
  params,
}: {
  params: { movieCd: string };
}) {
  return (
    <div>
      <h1>Movie Details</h1>
      <p>Movie Code: {params.movieCd}</p>
    </div>
  );
}
