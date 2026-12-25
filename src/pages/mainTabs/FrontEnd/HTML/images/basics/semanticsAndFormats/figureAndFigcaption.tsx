import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const FigureAndFigcaption = () => {
  const markdownFilePath = 'FrontEnd/HTML/images/basics/semanticsAndFormats/figureAndFigcaption';

  return (
    <>
      <PageLayout>
        <PageTitle title="Figure & Figcaption" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default FigureAndFigcaption;
