import {Component} from 'react'

import {VscBold} from 'react-icons/vsc'

import {GoItalic} from 'react-icons/go'

import {AiOutlineUnderline} from 'react-icons/ai'

import {
  AppContainer,
  ContentContainer,
  ImageContainer,
  Heading,
  ImageElement,
  Image,
  EditorContainer,
  ButtonContainer,
  Button,
  ItalicButton,
  UnderlineButton,
  HrElement,
  TextAreaElement,
} from './style'

class TextEditor extends Component {
  state = {
    textToBold: false,
    textToItalic: false,
    textToUnderline: false,
  }

  bold = () => {
    this.setState(prevState => ({textToBold: !prevState.textToBold}))
  }

  italic = () => {
    this.setState(prevState => ({textToItalic: !prevState.textToItalic}))
  }

  underline = () => {
    this.setState(prevState => ({textToUnderline: !prevState.textToUnderline}))
  }

  render() {
    const {textToBold, textToItalic, textToUnderline} = this.state

    const color = textToBold ? '#faff00' : '#f1f5f9'

    const italicButtonColor = textToItalic ? '#faff00' : '#f1f5f9'

    const underlineButtonColor = textToUnderline ? '#faff00' : '#f1f5f9'

    const fontWeight = textToBold ? 'bold' : 'normal'

    const fontStyle = textToItalic ? 'italic' : 'normal'

    const textDecoration = textToUnderline ? 'underline' : 'normal'

    return (
      <AppContainer>
        <ContentContainer>
          <ImageContainer>
            <div>
              <Heading>Text Editor</Heading>
              <ImageElement>
                <Image
                  src="https://assets.ccbp.in/frontend/react-js/text-editor-img.png"
                  alt="text editor"
                  className="image"
                />
              </ImageElement>
            </div>
            <EditorContainer>
              <ButtonContainer>
                <li>
                  <Button
                    data-testid="bold"
                    color={color}
                    type="button"
                    onClick={this.bold}
                  >
                    <VscBold size={25} />
                  </Button>
                </li>
                <li>
                  <ItalicButton
                    data-testid="italic"
                    className="button"
                    color={italicButtonColor}
                    type="button"
                    onClick={this.italic}
                  >
                    <GoItalic size={25} />
                  </ItalicButton>
                </li>
                <li>
                  <UnderlineButton
                    data-testid="underline"
                    className="button"
                    color={underlineButtonColor}
                    type="button"
                    onClick={this.underline}
                  >
                    <AiOutlineUnderline size={25} />
                  </UnderlineButton>
                </li>
              </ButtonContainer>
              <HrElement />
              <TextAreaElement
                fontWeight={fontWeight}
                fontStyle={fontStyle}
                textDecoration={textDecoration}
              />
            </EditorContainer>
          </ImageContainer>
        </ContentContainer>
      </AppContainer>
    )
  }
}

export default TextEditor
