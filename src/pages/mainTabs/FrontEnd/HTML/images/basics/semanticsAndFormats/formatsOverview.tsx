import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const FormatsOverview = () => {
  const markdownFilePath = 'FrontEnd/HTML/images/basics/semanticsAndFormats/formatsOverview';

  return (
    <>
      <PageLayout>
        <PageTitle title="Formats Overview (PNG/JPEG/WebP/AVIF/SVG)" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default FormatsOverview;
