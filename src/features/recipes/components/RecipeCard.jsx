import PropTypes from 'prop-types';
import styles from './RecipeCard.module.css';

function RecipeCard({
  title,
  category,
  description,
  prepTime,
  servings,
  difficulty,
  ingredients,
  instructions,
}) {
  return (
    <article className={`${styles.card} ${styles.recipes__card}`} title={description}>
      <h3 className={styles.card__title} title={category}>
        {title}
      </h3>
      <div className={styles.card__ingredients}>
        <h4 className={styles.card__subtitle}>Ingredientes:</h4>
        <ul className={styles.card__list}>
          {ingredients.map((ingredient) => {
            return (
              <li className={styles.card__item} key={ingredient._id}>
                <p className={styles.card__text}>
                  {ingredient.name} / {ingredient.quantity}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
      <div className={styles.card__preparation}>
        <h4 className={styles.card__subtitle}>Modo de preparo:</h4>
        <ul className={styles.card__list}>
          {instructions.map((instruction, index) => {
            return (
              <li className={styles.card__item} key={`instruction-${index}`}>
                <p className={styles.card__text}>{instruction}</p>
              </li>
            );
          })}
        </ul>
      </div>

      <div className={styles.card__time}>
        <h4 className={styles.card__subtitle}>Tempo de preparo:</h4>
        <p className={styles.card__text}>{prepTime}</p>
      </div>

      <div className={styles.card__servings}>
        <h4 className={styles.card__subtitle}>Porções:</h4>
        <p className={styles.card__text}>{servings}</p>
      </div>

      <div className={styles.card__difficulty}>
        <h4 className={styles.card__subtitle}>Dificuldade:</h4>
        <p className={styles.card__text}>{difficulty}</p>
      </div>
    </article>
  );
}

RecipeCard.propTypes = {
  title: PropTypes.string.isRequired,
  category: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  prepTime: PropTypes.number.isRequired,
  servings: PropTypes.number.isRequired,
  difficulty: PropTypes.string.isRequired,
  ingredients: PropTypes.array.isRequired,
  instructions: PropTypes.array.isRequired,
};

export default RecipeCard;
