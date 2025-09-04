import {
  Card,
  ImageBox,
  TagBar,
  Tag,
  Body,
  TitleRow,
  Title,
  Rating,
  Description,
  ActionLink
} from './styles'

export type Restaurant = {
  id: string | number
  slug?: string
  name: string
  description: string
  rating: number
  image: string
  tags?: string[]
}

type Props = {
  data: Restaurant
}

const RestaurantCard = ({ data }: Props) => {
  const { name, description, rating, image, tags } = data

  return (
    <Card>
      <ImageBox>
        <img src={image} alt={name} />
        {tags && tags.length > 0 && (
          <TagBar>
            {tags.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </TagBar>
        )}
      </ImageBox>
      <Body>
        <TitleRow>
          <Title>{name}</Title>
          <Rating value={rating} />
        </TitleRow>
        <Description>{description}</Description>
        <ActionLink to={`/restaurante/${data.id}`}>Saiba mais</ActionLink>
      </Body>
    </Card>
  )
}

export default RestaurantCard
