// Write your code here
import {Component} from 'react'
import './index.css'

class ReviewsCarousel extends Component {
  state = {activeReview: 0}

  onClickRightArrow = () => {
    const {activeReview} = this.state
    const {reviewsList} = this.props

    if (activeReview < reviewsList.length - 1) {
      this.setState(preState => ({activeReview: preState.activeReview + 1}))
    }
  }

  onClickLeftArrow = () => {
    const {activeReview} = this.state

    if (activeReview > 0) {
      this.setState(preState => ({activeReview: preState.activeReview - 1}))
    }
  }

  renderActiveReview = review => {
    const {imgUrl, username, companyName, description} = review

    return (
      <div className="review-card">
        <img src={imgUrl} alt={username} className="user-review-img" />
        <p className="username">{username}</p>
        <p className="company-name">{companyName}</p>
        <p className="description">{description}</p>
      </div>
    )
  }

  render() {
    const {reviewsList} = this.props
    const {activeReview} = this.state
    const currentReviewDetails = reviewsList[activeReview]
    return (
      <div className="app-container">
        <h1 className="heading">Reviews</h1>
        <div className="reviews-container">
          <button className="btn" type="button" onClick={this.onClickLeftArrow} data-testid="leftArrow">
            <img
              src="https://assets.ccbp.in/frontend/react-js/left-arrow-img.png"
              alt="left arrow"
              className="arrow"
            />
          </button>
          {this.renderActiveReview(currentReviewDetails)}
          <button
            className="btn"
            type="button"
            data-testid="rightArrow"
            onClick={this.onClickRightArrow}
          >
            <img
              src="https://assets.ccbp.in/frontend/react-js/right-arrow-img.png"
              alt="right arrow"
              className="arrow"
            />
          </button>
        </div>
      </div>
    )
  }
}
export default ReviewsCarousel
