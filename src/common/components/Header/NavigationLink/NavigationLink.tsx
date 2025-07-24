import { ButtonWithoutButton } from '../../ButtonWithoutButton/ButtonWithoutButton';

type Props = {
  url: string;
  title: string;
};

export const NavigationLink = ({ url, title }: Props) => {
  return (
    <ButtonWithoutButton url={url}>
      <h3 style={{ fontWeight: 500, textTransform: 'uppercase' }}>{title}</h3>
    </ButtonWithoutButton>
  );
};
