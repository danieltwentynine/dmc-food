import styled from 'styled-components'
import RestaurantCard, { Restaurant } from '../RestaurantCard'

const Grid = styled.section`
  margin: 40px 0 64px;

  .grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 32px;
  }

  @media (min-width: 900px) {
    .grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }
`

type Props = {
  items: Restaurant[]
}

const RestaurantGrid = ({ items }: Props) => (
  <Grid>
    <div className="container">
      <div className="grid">
        {items.map((r) => (
          <RestaurantCard key={r.id} data={r} />
        ))}
      </div>
    </div>
  </Grid>
)

export default RestaurantGrid

